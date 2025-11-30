import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  useColorScheme,
  View,
} from 'react-native';
import TodoItem from '../../components/TodoItem';

interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
}

const STORAGE_KEY = '@todo_list';

export default function TodoListScreen() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputText, setInputText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  // Load todos from AsyncStorage on mount
  useEffect(() => {
    loadTodos();
  }, []);

  // Save todos to AsyncStorage whenever they change
  useEffect(() => {
    saveTodos();
  }, [todos]);

  const loadTodos = async () => {
    try {
      const storedTodos = await AsyncStorage.getItem(STORAGE_KEY);
      if (storedTodos) {
        setTodos(JSON.parse(storedTodos));
      }
    } catch (error) {
      console.error('Error loading todos:', error);
    }
  };

  const saveTodos = async () => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch (error) {
      console.error('Error saving todos:', error);
    }
  };

  const addTodo = () => {
    if (inputText.trim() === '') return;

    if (editingId) {
      // Update existing todo
      setTodos(
        todos.map((todo) =>
          todo.id === editingId ? { ...todo, text: inputText.trim() } : todo
        )
      );
      setEditingId(null);
    } else {
      // Add new todo
      const newTodo: Todo = {
        id: Date.now().toString(),
        text: inputText.trim(),
        completed: false,
        createdAt: Date.now(),
      };
      setTodos([newTodo, ...todos]);
    }
    setInputText('');
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter((todo) => todo.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setInputText('');
    }
  };

  const toggleComplete = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const startEdit = (todo: Todo) => {
    setEditingId(todo.id);
    setInputText(todo.text);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setInputText('');
  };

  const clearCompleted = () => {
    Alert.alert(
      'ลบรายการที่เสร็จแล้ว',
      'คุณแน่ใจหรือไม่ว่าต้องการลบรายการที่ทำเสร็จแล้วทั้งหมด?',
      [
        { text: 'ยกเลิก', style: 'cancel' },
        {
          text: 'ลบเลย',
          style: 'destructive',
          onPress: () => {
            setTodos(todos.filter((t) => !t.completed));
          },
        },
      ]
    );
  };

  const completedCount = todos.filter((t) => t.completed).length;
  const totalCount = todos.length;

  const filteredTodos = todos.filter((todo) =>
    todo.text.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderTodoItem = ({ item }: { item: Todo }) => (
    <TodoItem
      todo={item}
      onToggle={() => toggleComplete(item.id)}
      onEdit={() => startEdit(item)}
      onDelete={() => deleteTodo(item.id)}
      isEditing={editingId === item.id}
    />
  );

  return (
    <View className="flex-1">
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <LinearGradient
        colors={isDark ? ['#1a1a2e', '#16213e', '#0f3460'] : ['#e3f2fd', '#bbdefb', '#90caf9']}
        className="flex-1"
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          className="flex-1 pt-12"
        >
          {/* Header */}
          <View className="px-5 pb-5">
            <Text className="text-4xl font-bold mb-2 text-blue-700 dark:text-white">
              ✨ Todo List
            </Text>

            {/* Search Bar */}
            <View className="flex-row items-center bg-white/90 dark:bg-slate-800/90 rounded-xl px-3 py-2 mb-3 shadow-sm">
              <Ionicons name="search" size={20} color={isDark ? '#ccc' : '#666'} />
              <TextInput
                className="flex-1 ml-2 text-base text-gray-800 dark:text-white"
                placeholder="ค้นหา..."
                placeholderTextColor={isDark ? '#888' : '#999'}
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
              {searchQuery !== '' && (
                <TouchableOpacity onPress={() => setSearchQuery('')}>
                  <Ionicons name="close-circle" size={18} color={isDark ? '#ccc' : '#666'} />
                </TouchableOpacity>
              )}
            </View>

            <View className="flex-row justify-between items-center">
              <Text className="text-base font-semibold text-gray-600 dark:text-gray-300">
                {completedCount} / {totalCount} เสร็จแล้ว
              </Text>

              {completedCount > 0 && (
                <TouchableOpacity
                  onPress={clearCompleted}
                  className="bg-red-100 dark:bg-red-900/30 px-3 py-1 rounded-full"
                >
                  <Text className="text-red-600 dark:text-red-400 text-sm font-medium">
                    ลบที่เสร็จแล้ว
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </View>

          {/* Input Section */}
          <View className="flex-row mx-5 mb-5 p-3 rounded-2xl items-center shadow-md bg-white/95 dark:bg-slate-800/95">
            <TextInput
              className="flex-1 text-base py-2 px-3 text-gray-800 dark:text-white"
              placeholder={editingId ? 'แก้ไข Todo...' : 'เพิ่ม Todo ใหม่...'}
              placeholderTextColor={isDark ? '#888' : '#999'}
              value={inputText}
              onChangeText={setInputText}
              onSubmitEditing={addTodo}
              returnKeyType="done"
            />
            <View className="flex-row gap-2">
              {editingId && (
                <TouchableOpacity
                  className="w-11 h-11 rounded-full justify-center items-center shadow-sm bg-orange-500"
                  onPress={cancelEdit}
                >
                  <Ionicons name="close" size={20} color="#fff" />
                </TouchableOpacity>
              )}
              <TouchableOpacity
                className={`w-11 h-11 rounded-full justify-center items-center shadow-sm ${editingId ? 'bg-blue-500' : 'bg-green-500'
                  } ${inputText.trim() === '' ? 'opacity-50' : ''}`}
                onPress={addTodo}
                disabled={inputText.trim() === ''}
              >
                <Ionicons name={editingId ? 'checkmark' : 'add'} size={24} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Todo List */}
          {todos.length === 0 ? (
            <View className="flex-1 justify-center items-center px-10">
              <Ionicons
                name="checkmark-done-circle-outline"
                size={80}
                color={isDark ? '#555' : '#ccc'}
              />
              <Text className="text-2xl font-bold mt-5 mb-2 text-gray-600 dark:text-gray-400">
                ยังไม่มี Todo
              </Text>
              <Text className="text-base opacity-70 text-gray-600 dark:text-gray-400">
                เพิ่ม Todo แรกของคุณเลย! 🚀
              </Text>
            </View>
          ) : (
            <FlatList
              data={filteredTodos}
              renderItem={renderTodoItem}
              keyExtractor={(item) => item.id}
              contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 20 }}
              showsVerticalScrollIndicator={false}
              ListEmptyComponent={
                <View className="items-center mt-10">
                  <Text className="text-gray-500 dark:text-gray-400">ไม่พบรายการที่ค้นหา</Text>
                </View>
              }
            />
          )}
        </KeyboardAvoidingView>
      </LinearGradient>
    </View>
  );
}
