import "./global.css"
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, Linking, SafeAreaView } from 'react-native'
import React, { useState, useRef } from 'react';
import { LinearGradient } from 'expo-linear-gradient'
import { BlurView } from "expo-blur";
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInUp, BounceIn } from 'react-native-reanimated';
import ProjectContainer from './components/projectContainer';

export default function HomeScreen() {
  const scrollRef = useRef('');
  const sections = ["Home", "About", "Projects", "Skills", "Contact"]; //No. of sections
  const [activeIndex, setActiveIndex] = useState(0); // active index state
  const height = 750;
  const openLink = (url) => {
    Linking.openURL(url).catch((err) => console.log("Error: ", err)); // for opening the links properly
  }
  
  const scrollToSections = (index) => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        y: index * height,
        animated: true,
      });
    }
  }

  return (
    <LinearGradient
      colors={["#F37261", "#1a2b3d", "#090b33"]}
      locations={[0, 0.5, 1]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{ flex: 1 }}
    >
      <SafeAreaView className="flex-1">
        <BlurView
          intensity={200}
          tint="dark"
          style={StyleSheet.absoluteFillObject}
        />

        {/* header */}
        <View className="h-28 w-100 justify-between px-10 py-4">
          <Text className='text-white text-4xl font-bold'>Portfolio</Text>
          <View className="flex-row justify-between">
            {sections.map((sections, index) => (
              <TouchableOpacity key={index} onPress={() => { scrollToSections(index); setActiveIndex(index); }}>
                <Text className={activeIndex === index ? "text-white font-bold text-l" : "text-gray-400"}>{sections}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* content */}
        <ScrollView
          className="flex-1"
          ref={scrollRef}
          pagingEnabled
          showsVerticalScrollIndicator={false}
          onScroll={(event) => {
            const index = Math.round(event.nativeEvent.contentOffset.y / height);
            setActiveIndex(index);
          }}
          scrollEventThrottle={10}
        >
          {/* Section 1 - Home */}
          <View style={{ height, alignItems: "center" }}>
            <Animated.Image entering={FadeInUp.delay(100).duration(1000).springify()} source={require('./assets/profile-image.png')} className='w-64 h-64 bg-white rounded-full mt-10' />
            <Animated.Text entering={FadeInUp.delay(100).duration(1000).springify()} className='my-10 text-gray-300 text-3xl font-bold'>Hi, I'm Siyad</Animated.Text>
            <Text className='my-10 text-gray-400 text-3xl font-semi-bold text-center w-36'>
              I'm a React native developer from India
            </Text>
            <Animated.View entering={FadeInUp.delay(100).duration(1000).springify()} className="mt-20">
              <Ionicons name='chevron-down-outline' size={30} color='#fff' />
            </Animated.View>
          </View>

          {/* Section 2  - About*/}
          <View style={{ height, alignItems: "center", }}>
            <Text className="text-white text-3xl font-bold mb-10 mt-16">About me</Text>
            <Text className="text-white w-80 text-justify text-2xl">Hi, I’m Siyad 👋
              I’m a React Native developer who enjoys building simple, clean, and user-friendly mobile apps.
              I love turning ideas into working apps and exploring new features in React Native to make
              projects more engaging and useful.</Text>
            <Text className="text-white w-80 text-justify text-2xl">
              I’m always learning, improving, and excited to take on challenges that push me to grow as a developer.</Text>
          </View>

          {/* Section 3 - Projects*/}
          <View style={{ height, alignItems: "center" }} className="w-full">
            <Text className="text-white text-3xl font-bold mb-10 mt-10">Projects</Text>
            <ProjectContainer title='Mobile Dating Application' image={require('./assets/DatingApp.jpg')} description='A matchmaking app that connects users in real-time based on location, interests, and preferences. Features include instant messaging, profile customization, and improved user experience.' />
            <ProjectContainer title='Lost and Found Mobile App' image={require('./assets/logoDark.png')} description='Developed a React Native mobile application that helps users report and find lost items. The app allows users to upload images of lost/found items, search by location or category, and connect with item owners or finders.' />
            <ProjectContainer title='To Do Application' image={require('./assets/todoApp.jpg')} description='Developed a React Native To-Do app with features to add, complete, and delete tasks. Implemented local storage for task persistence and applied clean UI design principles.' />
          </View>

          {/* Section 4 - Skills */}
          <View style={{ height, alignItems: "center" }}>
            <Text className="text-white text-3xl font-bold ">Skills</Text>
            <View className="flex-row w-80 justify-between my-10">
              <Animated.Image entering={BounceIn.delay(100)} className="w-20 h-20" source={require('./assets/React.png')} />
              <Animated.Image entering={BounceIn.delay(200)} className="w-20 h-20" source={require('./assets/Expo.png')} />
              <Animated.Image entering={BounceIn.delay(300)} className="w-20 h-20" source={require('./assets/Html.png')} />
            </View>
            <View className="flex-row w-80 justify-between my-10">
              <Animated.Image entering={BounceIn.delay(400)} className="w-20 h-20" source={require('./assets/Css.png')} />
              <Animated.Image entering={BounceIn.delay(500)} className="w-20 h-20" source={require('./assets/javascript.png')} />
              <Animated.Image entering={BounceIn.delay(600)} className="w-20 h-20" source={require('./assets/python.png')} />
            </View>
            <View className="flex-row w-80 justify-between my-10">
              <Animated.Image entering={BounceIn.delay(700)} className="w-20 h-20" source={require('./assets/Mongodb.png')} />
              <Animated.Image entering={BounceIn.delay(800)} className="w-20 h-20" source={require('./assets/Postman.png')} />
              <Animated.Image entering={BounceIn.delay(900)} className="w-20 h-20" source={require('./assets/Github.png')} />
            </View>
          </View>

          {/* Section 5 - Contact*/}
          <View style={{ height, alignItems: "center", }}>
            <Text className="text-white text-3xl font-bold mt-1">Get in touch</Text>
            <Text className="text-gray-400 text-lg mt-5">Feel free to connect.</Text>
            <View className="flex-row w-80 justify-between my-10">
              <TouchableOpacity onPress={() => openLink("https://wa.me/916238287784")}><Image className="w-10 h-10" source={require('./assets/whatsapp.png')}/></TouchableOpacity>
              <TouchableOpacity onPress={() => openLink("googlegmail://co?to=siyad1911@gmail.com&subject=Contact&body=Hello%20Siyad")}><Image className="w-10 h-10" source={require('./assets/gmail.png')}/></TouchableOpacity>
              <TouchableOpacity onPress={() => openLink("https://www.linkedin.com/in/siyad-s-28911523b/")}><Image className="w-10 h-10" source={require('./assets/Linkedin.png')}/></TouchableOpacity>
              <TouchableOpacity onPress={() => openLink("https://github.com/Siyad19")}><Image className="w-10 h-10" source={require('./assets/Github.png')}/></TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}