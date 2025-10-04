import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';

const AddPost = ({ onAddPost }) => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');

    const handleAddPost = () => {
        if (title && content) {
            onAddPost({ title, content });
            setTitle('');
            setContent('');
        }
    };

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                placeholder="Post Title"
                value={title}
                onChangeText={setTitle}
            />
            <TextInput
                style={styles.input}
                placeholder="Post Content"
                value={content}
                onChangeText={setContent}
                multiline
            />
            <Button title="Add Post" onPress={handleAddPost} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 16,
    },
    input: {
        height: 40,
        borderColor: 'gray',
        borderWidth: 1,
        marginBottom: 12,
        paddingHorizontal: 8,
    },
});

export default AddPost;