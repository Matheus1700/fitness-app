import React from "react";
import { Tabs } from "expo-router";

const _layout = () => {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#000', headerShown: false }}>
      <Tabs.Screen
        name="/home"
        options={{
          title: 'Home'
        }}
      />
      <Tabs.Screen
        name="/user"
        options={{
          title: 'Settings'
        }}
      />
    </Tabs>
  );
};

export default _layout;
