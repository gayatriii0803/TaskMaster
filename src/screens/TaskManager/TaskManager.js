import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Modal,
  TextInput,
  Button,
  ScrollView,
  TouchableWithoutFeedback,
  Keyboard,
  StyleSheet,
  StatusBar,
  Platform,
} from 'react-native';
import { getTasks, addTask, updateTask, deleteTask } from '../../../firebaseConfig';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Alert } from 'react-native';

// Fixed import - using named import for both styles and theme
import styles, { theme } from './TaskManagerStyles';

const TaskManager = () => {
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPriority, setFilterPriority] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    const fetchData = async () => {
      const fetchedTasks = await getTasks();
      const sorted = fetchedTasks.sort(
        (a, b) => new Date(a.dueDate) - new Date(b.dueDate)
      );
      setTasks(sorted);
    };
    fetchData();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [tasks, searchQuery, filterPriority, filterStatus]);

  const applyFilters = () => {
    let updated = [...tasks];

    if (filterStatus !== 'all') {
      updated = updated.filter(task =>
        filterStatus === 'completed' ? task.completed : !task.completed
      );
    }

    if (filterPriority !== 'all') {
      updated = updated.filter(task => task.priority === filterPriority);
    }

    if (searchQuery.trim()) {
      updated = updated.filter(task =>
        task.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredTasks(updated);
  };

  const formatDate = (dateStr) => {
    const getStartOfDay = (date) => {
      const d = new Date(date);
      d.setHours(0, 0, 0, 0);
      return d;
    };

    const today = getStartOfDay(new Date());
    const taskDate = getStartOfDay(new Date(dateStr));
    const diff = (taskDate - today) / (1000 * 60 * 60 * 24);

    if (diff === 0) return 'Today';
    if (diff === 1) return 'Tomorrow';
    if (diff === -1) return 'Yesterday';
    if (diff > 1 && diff <= 7) return 'This Week';

    return taskDate.toLocaleDateString();
  };

  const groupTasksByDate = () => {
    return filteredTasks.reduce((acc, task) => {
      const key = formatDate(task.dueDate);
      if (!acc[key]) acc[key] = [];
      acc[key].push(task);
      return acc;
    }, {});
  };

  const handleAddTask = (newTask) => {
    const newTaskWithId = {
      ...newTask,
      id: `${Date.now()}`,
      dueDate: newTask.dueDate.toISOString(),
    };
    setTasks(prev => [...prev, newTaskWithId]);
    addTask(newTaskWithId);
  };

  const handleDeleteTask = (taskId, taskTitle) => {
    Alert.alert(
      'Delete Task',
      `Are you sure you want to delete "${taskTitle}"?`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            setTasks(prev => prev.filter(task => task.id !== taskId));
            await deleteTask(taskId);
          },
        },
      ],
      { cancelable: true }
    );
  };

  const handleEditTask = (updatedTask) => {
    const updated = {
      ...updatedTask,
      dueDate: updatedTask.dueDate.toISOString(),
    };
    setTasks(prev =>
      prev.map(task => (task.id === updated.id ? updated : task))
    );
    updateTask(updated.id, updated);
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return theme.danger;
      case 'medium': return theme.warning;
      case 'low': return theme.success;
      default: return theme.gray;
    }
  };

  const getTagColor = (index) => {
    const colors = [theme.purple, theme.orange, theme.teal, theme.pink, theme.info];
    return colors[index % colors.length];
  };

  const renderTask = (task) => (
    <TouchableOpacity
      key={task.id}
      style={styles.taskCard}
      onPress={() => {
        setSelectedTask({ ...task, dueDate: new Date(task.dueDate) });
        setIsEditing(true);
        setModalVisible(true);
      }}
      activeOpacity={0.8}
    >
      <View style={styles.taskHeader}>
        <View style={styles.taskCheckbox}>
          <View style={[
            styles.checkbox,
            task.completed && styles.checkedBox,
            { borderColor: getPriorityColor(task.priority) }
          ]}>
            {task.completed && <Text style={styles.checkmark}>✓</Text>}
          </View>
        </View>
        <View style={styles.taskContent}>
          <Text style={[styles.taskTitle, task.completed && styles.completedTaskTitle]}>
            {task.title}
          </Text>
          {task.description && (
            <Text style={styles.taskDescription} numberOfLines={2}>
              {task.description}
            </Text>
          )}
        </View>
        <View style={[styles.priorityIndicator, { backgroundColor: getPriorityColor(task.priority) }]} />

        {/* Add delete button */}
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={(e) => {
            e.stopPropagation(); // Prevent task card press
            handleDeleteTask(task.id, task.title);
          }}
          activeOpacity={0.7}
        >
          <Text style={styles.deleteButtonText}>🗑️</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.taskFooter}>
        <View style={styles.tagContainer}>
          {task.tags?.slice(0, 3).map((tag, index) => (
            <View key={`${task.id}-${tag}`} style={[styles.tag, { backgroundColor: getTagColor(index) }]}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
          {task.tags?.length > 3 && (
            <View style={[styles.tag, { backgroundColor: theme.lightGray }]}>
              <Text style={[styles.tagText, { color: theme.gray }]}>+{task.tags.length - 3}</Text>
            </View>
          )}
        </View>
        <View style={styles.taskStatus}>
          <Text style={[styles.statusText, { color: task.completed ? theme.success : theme.warning }]}>
            {task.completed ? 'Completed' : 'Pending'}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const TaskModal = () => {
    const [currentTask, setCurrentTask] = useState(
      selectedTask || {
        title: '',
        description: '',
        dueDate: new Date(),
        completed: false,
        priority: 'low',
      }
    );
    const [showDatePicker, setShowDatePicker] = useState(false);

    const handleSave = () => {
      if (isEditing) {
        handleEditTask(currentTask);
      } else {
        handleAddTask(currentTask);
      }
      setModalVisible(false);
    };

    const handleTagChange = (text) => {
      const tags = text.split(',').map(tag => tag.trim()).filter(Boolean);
      setCurrentTask(prev => ({ ...prev, tags }));
    };

    return (
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        statusBarTranslucent={true}
      >
        <View style={styles.modalOverlay}>
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View style={styles.modalContainer}>
              <View style={styles.modalHandle} />
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>
                  {isEditing ? 'Edit Task' : 'Create New Task'}
                </Text>
                <TouchableOpacity
                  onPress={() => setModalVisible(false)}
                  style={styles.closeButton}
                >
                  <Text style={styles.closeButtonText}>✕</Text>
                </TouchableOpacity>
              </View>

              <ScrollView style={styles.modalContent} showsVerticalScrollIndicator={false}>
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Task Title</Text>
                  <TextInput
                    placeholder="Enter task title..."
                    value={currentTask.title}
                    onChangeText={text =>
                      setCurrentTask(prev => ({ ...prev, title: text }))
                    }
                    style={styles.input}
                    placeholderTextColor={theme.gray}
                  />
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Description</Text>
                  <TextInput
                    placeholder="Add a description..."
                    value={currentTask.description}
                    onChangeText={text =>
                      setCurrentTask(prev => ({ ...prev, description: text }))
                    }
                    style={[styles.input, styles.textArea]}
                    multiline
                    numberOfLines={4}
                    textAlignVertical="top"
                    placeholderTextColor={theme.gray}
                  />
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Due Date</Text>
                  <TouchableOpacity
                    onPress={() => setShowDatePicker(true)}
                    style={styles.dateButton}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.dateButtonText}>
                      📅 {currentTask.dueDate.toDateString()}
                    </Text>
                  </TouchableOpacity>
                </View>

                {showDatePicker && (
                  <DateTimePicker
                    value={currentTask.dueDate}
                    mode="date"
                    display="default"
                    onChange={(event, selected) => {
                      setShowDatePicker(false);
                      if (selected) {
                        setCurrentTask(prev => ({ ...prev, dueDate: selected }));
                      }
                    }}
                  />
                )}

                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Priority Level</Text>
                  <View style={styles.priorityContainer}>
                    {['low', 'medium', 'high'].map(priority => (
                      <TouchableOpacity
                        key={priority}
                        onPress={() => setCurrentTask(prev => ({ ...prev, priority }))}
                        style={[
                          styles.priorityButton,
                          currentTask.priority === priority && styles.activePriorityButton,
                          { borderColor: getPriorityColor(priority) }
                        ]}
                        activeOpacity={0.8}
                      >
                        <View style={[
                          styles.priorityDot,
                          { backgroundColor: getPriorityColor(priority) }
                        ]} />
                        <Text style={[
                          styles.priorityText,
                          currentTask.priority === priority && { color: getPriorityColor(priority) }
                        ]}>
                          {priority.charAt(0).toUpperCase() + priority.slice(1)}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Tags</Text>
                  <TextInput
                    placeholder="Enter tags separated by commas..."
                    value={currentTask.tags?.join(', ')}
                    onChangeText={handleTagChange}
                    style={styles.input}
                    placeholderTextColor={theme.gray}
                  />
                </View>

                <View style={styles.inputGroup}>
                  <TouchableOpacity
                    onPress={() =>
                      setCurrentTask(prev => ({
                        ...prev,
                        completed: !prev.completed,
                      }))
                    }
                    style={styles.completedToggle}
                    activeOpacity={0.7}
                  >
                    <View style={[
                      styles.toggleCheckbox,
                      currentTask.completed && styles.toggleChecked
                    ]}>
                      {currentTask.completed && <Text style={styles.toggleCheckmark}>✓</Text>}
                    </View>
                    <Text style={styles.toggleLabel}>Mark as completed</Text>
                  </TouchableOpacity>
                </View>
              </ScrollView>

              <View style={styles.modalFooter}>
                <TouchableOpacity
                  onPress={() => setModalVisible(false)}
                  style={[styles.modalButton, styles.cancelButton]}
                  activeOpacity={0.8}
                >
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={handleSave}
                  style={[styles.modalButton, styles.saveButton]}
                  activeOpacity={0.8}
                >
                  <Text style={styles.saveButtonText}>
                    {isEditing ? 'Update Task' : 'Create Task'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </Modal>
    );
  };

  const grouped = groupTasksByDate();

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={theme.primary} barStyle="light-content" />

      {/* Enhanced Header */}
      <View style={styles.header}>
        <View style={styles.headerGradient} />
        <View style={styles.headerContent}>
          <View style={styles.headerTop}>
            <Text style={styles.headerTitle}>My Tasks</Text>
            <View style={styles.headerStats}>
              <Text style={styles.statsText}>{filteredTasks.length} tasks</Text>
            </View>
          </View>
          <View style={styles.searchContainer}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Search tasks..."
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholderTextColor="rgba(255,255,255,0.7)"
            />
          </View>
        </View>
      </View>

      {/* Enhanced Filter Container */}
      <View style={styles.filterSection}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScrollView}>
          <View style={styles.filterGroup}>
            <Text style={styles.filterGroupTitle}>Status</Text>
            <View style={styles.filterButtons}>
              {['all', 'completed', 'pending'].map(status => (
                <TouchableOpacity
                  key={status}
                  onPress={() => setFilterStatus(status)}
                  style={[
                    styles.filterButton,
                    filterStatus === status && styles.activeFilterButton,
                  ]}
                  activeOpacity={0.8}
                >
                  <Text style={[
                    styles.filterButtonText,
                    filterStatus === status && styles.activeFilterText
                  ]}>
                    {status === 'all' ? 'All' : status.charAt(0).toUpperCase() + status.slice(1)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.filterGroup}>
            <Text style={styles.filterGroupTitle}>Priority</Text>
            <View style={styles.filterButtons}>
              {['all', 'low', 'medium', 'high'].map(priority => (
                <TouchableOpacity
                  key={priority}
                  onPress={() => setFilterPriority(priority)}
                  style={[
                    styles.filterButton,
                    filterPriority === priority && styles.activeFilterButton,
                  ]}
                  activeOpacity={0.8}
                >
                  <Text style={[
                    styles.filterButtonText,
                    filterPriority === priority && styles.activeFilterText
                  ]}>
                    {priority === 'all' ? 'All' : priority.charAt(0).toUpperCase() + priority.slice(1)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </ScrollView>
      </View>

      {/* Enhanced Task List */}
      <ScrollView style={styles.taskList} showsVerticalScrollIndicator={false}>
        {Object.keys(grouped).length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>📝</Text>
            <Text style={styles.emptyTitle}>No tasks found</Text>
            <Text style={styles.emptySubtitle}>
              {searchQuery ? 'Try adjusting your search or filters' : 'Tap the + button to create your first task'}
            </Text>
          </View>
        ) : (
          Object.entries(grouped).map(([group, items]) => (
            <View key={group} style={styles.taskGroup}>
              <View style={styles.groupHeader}>
                <Text style={styles.groupTitle}>{group}</Text>
                <View style={styles.groupBadge}>
                  <Text style={styles.groupBadgeText}>{items.length}</Text>
                </View>
              </View>
              {items.map(renderTask)}
            </View>
          ))
        )}
      </ScrollView>

      {/* Enhanced Floating Action Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => {
          setIsEditing(false);
          setSelectedTask(null);
          setModalVisible(true);
        }}
        activeOpacity={0.8}
      >
        <View style={styles.fabGradient}>
          <Text style={styles.fabIcon}>+</Text>
        </View>
      </TouchableOpacity>

      <TaskModal />
    </View>
  );
};

export default TaskManager;