import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native'
import React from 'react'
import { LinearGradient } from 'expo-linear-gradient'
import { BlurView } from 'expo-blur'

export default function ProjectContainer({ title, image, description }) {
    return (
        <TouchableOpacity className="w-96 mb-5">
            <LinearGradient
                colors={['rgba(47,61,89,0.8)', 'rgba(11,19,38,0.6)']}
                locations={[0.6, 1]}
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
                style={{ borderRadius: 10}}>
                <BlurView
                    intensity={50}
                    tint="light"
                    style={StyleSheet.absoluteFillObject}
                />
                <View className="flex-row">
                    <Image source={image} className="w-24 h-32 mx-3 my-4 rounded-lg" />
                    <View className=" my-3 mr-3 flex-1">
                        <Text className=" text-white font-bold">{title}</Text>
                        <Text className=" text-white font-light text-sm text-justify">{description}</Text>
                    </View>
                </View>

            </LinearGradient>
        </TouchableOpacity>
    )
}