import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Animated, Text, TouchableOpacity, View } from 'react-native';

interface Todo {
    id: string;
    text: string;
    completed: boolean;
    createdAt: number;
}

interface TodoItemProps {
    todo: Todo;
    onToggle: () => void;
    onEdit: () => void;
    onDelete: () => void;
    isEditing: boolean;
}

export default function TodoItem({ todo, onToggle, onEdit, onDelete, isEditing }: TodoItemProps) {
    const [scaleAnim] = useState(new Animated.Value(1));

    const handlePress = () => {
        Animated.sequence([
            Animated.timing(scaleAnim, {
                toValue: 0.95,
                duration: 100,
                useNativeDriver: true,
            }),
            Animated.timing(scaleAnim, {
                toValue: 1,
                duration: 100,
                useNativeDriver: true,
            }),
        ]).start();
        onToggle();
    };

    return (
        <Animated.View
            className={`flex-row items-center p-4 rounded-xl mb-3 shadow-sm ${isEditing ? 'border-2 border-blue-500' : ''
                } dark:bg-slate-800 bg-white/95`}
            style={{ transform: [{ scale: scaleAnim }] }}
        >
            <TouchableOpacity onPress={handlePress} className="mr-3">
                <View
                    className={`w-6 h-6 rounded-full border-2 justify-center items-center ${todo.completed
                            ? 'bg-green-500 border-green-500'
                            : 'border-gray-300 dark:border-gray-500'
                        }`}
                >
                    {todo.completed && <Ionicons name="checkmark" size={16} color="#fff" />}
                </View>
            </TouchableOpacity>

            <View className="flex-1 mr-2">
                <Text
                    className={`text-base ${todo.completed
                            ? 'line-through text-gray-400 dark:text-gray-500'
                            : 'text-gray-800 dark:text-white'
                        }`}
                    numberOfLines={2}
                >
                    {todo.text}
                </Text>
            </View>

            <View className="flex-row gap-2">
                <TouchableOpacity onPress={onEdit} className="p-2">
                    <Ionicons name="create-outline" size={20} className="text-blue-500 dark:text-blue-400" color="#3b82f6" />
                </TouchableOpacity>
                <TouchableOpacity onPress={onDelete} className="p-2">
                    <Ionicons name="trash-outline" size={20} className="text-red-500 dark:text-red-400" color="#ef4444" />
                </TouchableOpacity>
            </View>
        </Animated.View>
    );
}
