import React, { useEffect, useState } from 'react';
import { View, Text, Button, FlatList } from 'react-native';
import AddPost from './AddPost';
import PostList from './PostList';
import { getPosts, logout } from '../api'; // Assuming you have an api.js file for API calls

const Home = ({ navigation }) => {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        fetchPosts();
    }, []);

    const fetchPosts = async () => {
        const fetchedPosts = await getPosts();
        setPosts(fetchedPosts);
    };

    const handleLogout = async () => {
        await logout();
        navigation.navigate('Login'); // Navigate to Login screen after logout
    };

    return (
        <View>
            <Text>Welcome to the Home Page!</Text>
            <AddPost onPostAdded={fetchPosts} />
            <PostList posts={posts} />
            <Button title="Logout" onPress={handleLogout} />
        </View>
    );
};

export default Home;