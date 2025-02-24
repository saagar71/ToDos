import React, { useState } from 'react';
import { ToDoActions } from './todos.actions';
import { StyleSheet, Text, TextInput, SafeAreaView, TouchableOpacity, View, FlatList} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { selectTodos } from './todos.selector';


export const Todos: React.FC = () => {
    const [title, setTitle] = useState('');
    const [notes, setNotes] = useState('');
    const dispatch = useDispatch();
    // Get the todos array from the store
    const todos = useSelector(selectTodos);

    const handleAdd = () => {
      const uniqueId = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  // Dispatch add todo action from here with the data
      dispatch(ToDoActions.ADD_TODO({title, notes, id:uniqueId ,date: Date.now().toString()}));
      setTitle('');
      setNotes('');
    };

    return (
    <SafeAreaView style={styles.container}>
      <View style={styles.containerView}>
        <Text style={styles.title}>Title</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter title"
          value={title}
          onChangeText={setTitle}
        />
        <Text style={styles.title}>Notes</Text>
        <TextInput
          style={styles.textInput}
          multiline={true}
          numberOfLines={2} // Number of lines to show initially
          placeholder="Type your text here..."
          value={notes}
          onChangeText={setNotes}
        />
        <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.listText}> Todos </Text>
      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.title}>{item.notes}</Text>
          </View>
        )}
      />

      </SafeAreaView>
    );
  };


  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: 'lightblue',
    },
    containerView: {
      margin: 5,
    },

    button:{
      marginTop: 20,
    },
    title: {
      fontSize: 18,
      textAlign: 'left',
    },
    textInput: {
      height: 120,
      borderWidth: 1,
      borderColor: 'gray',
      padding: 10,
      textAlignVertical: 'top', // Ensures the text starts at the top
      borderRadius: 8,
    },
    addButton:{
      backgroundColor: 'blue',
      padding: 10,
      borderRadius: 8,
      margin: 10,
    },
    addButtonText:{
      color: 'white',
      textAlign: 'center',
      fontSize: 16,
    },
    input: {
      height: 40,
      borderColor: 'gray',
      borderWidth: 1,
      marginBottom: 16,
      borderRadius: 8,
      paddingHorizontal: 8,
    },
    row: {
      padding: 10,
      flexDirection: 'column',
      backgroundColor: 'yellow',
      margin: 5,
      borderRadius: 8,
      borderColor: 'black',
      borderWidth: 1,
    },
    listText: {
      width: '100%', textAlign:'center', fontWeight:700,
    },

  });
