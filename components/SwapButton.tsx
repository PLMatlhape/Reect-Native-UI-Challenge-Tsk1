import React from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Colors } from '../constants/Colors';

interface SwapButtonProps {
  onPress?: () => void;
}

export default function SwapButton({ onPress }: SwapButtonProps) {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.button}>
        <Image 
          source={require('../assets/images/arrow_swap_icon.png')}
          style={styles.icon}
          resizeMode="contain"
        />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: -24,
    zIndex: 10,
  },
  button: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#1a1520',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 5,
    borderColor: Colors.dark.background,
  },
  icon: {
    width: 24,
    height: 24,
    tintColor: Colors.dark.text,
    transform: [{ rotate: '90deg' }],
  },
});
