import { View, Text, ImageBackground, Image } from 'react-native'
import React from 'react'
import {Tabs} from 'expo-router'
import {images} from '@/constants/images'
import { icons } from '@/constants/icons'

const Tabicon = ({focused, icon, title}: any) => {
  if (focused) {
  return (
           <ImageBackground
             source={images.highlight}
             className='flex flex-row w-full flex-1 min-w-[112px] min-h-16 mt-4 justify-center items-center rounded-full overflow-hidden'>
             <Image source={icon} tintColor='#151312' className='size-5'></Image>
             <Text className='text-secondary test-base font-semibold ml-2'>{title}</Text> 
          </ImageBackground>
        )
}
return (
  <View className='size-10 justify-center items-center mt-4 rounded-full'>
    <Image
      source={icon}
      tintColor='#A8B5DB'
      className='Size-5'
    />
  </View>
)
}


const _layout = () => {
  return (
    <Tabs
    screenOptions ={{
      tabBarShowLabel: false,
      tabBarItemStyle: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
      },
      tabBarStyle: {
        backgroundColor: '#0f0d23',
        borderRadius: 50,
        marginHorizontal: 20,
        marginBottom: 36,
        height: 52,
        position: 'absolute',
        overflow: 'hidden',
        borderColor: '#0f0d23'

      }
    }}
    >
      <Tabs.Screen 
      name='index'
      options={{headerShown: false,
        title: 'Home',
        tabBarIcon: ({focused}) => (
          <Tabicon
            focused={focused}
            icon={icons.home} 
            title ='Home'
          />
  )}}></Tabs.Screen>
      <Tabs.Screen 
      name='profile'
      options={{headerShown: false,
        title: 'Profile',
        tabBarIcon: ({focused}) => (
          <Tabicon
            focused={focused}
            icon={icons.person} 
            title ='Profile'
            />
        )
        
      }}></Tabs.Screen>
      <Tabs.Screen 
      name='saved'
      options={{headerShown: false,
        title: 'Saved',
        tabBarIcon: ({focused}) => (
          <Tabicon
            focused={focused}
            icon={icons.save} 
            title ='Saved'
            />
        )
      }}></Tabs.Screen>
      <Tabs.Screen 
      name='search'
      options={{headerShown: false,
        title: 'Search',
        tabBarIcon: ({focused}) => (
          <Tabicon
            focused={focused}
            icon={icons.search} 
            title ='Search'
            />
        )
      }}></Tabs.Screen>
    </Tabs>
  )
}

export default _layout