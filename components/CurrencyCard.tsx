import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../constants/Colors';

interface CurrencyCardProps {
  symbol: string;
  currencyCode: string;
  amount: string;
  balance: number;
  onPress?: () => void;
}

export default function CurrencyCard({ 
  symbol, 
  currencyCode, 
  amount, 
  balance,
  onPress 
}: CurrencyCardProps) {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['rgba(80, 50, 120, 0.4)', 'rgba(20, 10, 30, 0.6)', 'rgba(10, 5, 15, 0.9)']}
        start={{ x: 1, y: 0 }}
        end={{ x: 0, y: 0 }}
        style={styles.gradient}
      >
        <TouchableOpacity style={styles.currencySelector} onPress={onPress}>
          {symbol === 'eth' ? (
            <Image 
              source={require('../assets/images/Ethe-icon.png')}
              style={styles.iconImage}
              resizeMode="contain"
            />
          ) : (
            <Text style={styles.symbol}>{symbol}</Text>
          )}
          <Text style={styles.currencyCode}>{currencyCode}</Text>
          <Text style={styles.dropdownIcon}>∨</Text>
        </TouchableOpacity>
        
        <Text style={styles.amount}>{amount}</Text>
        
        <View style={styles.balanceRow}>
          <Text style={styles.balanceLabel}>Balance</Text>
          <Text style={styles.balanceValue}>{balance.toLocaleString()}</Text>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#000000',
    borderRadius: 24,
    overflow: 'hidden',
    minHeight: 170,
  },
  gradient: {
    padding: 24,
    minHeight: 170,
    borderRadius: 24,
  },
  currencySelector: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  iconImage: {
    width: 36,
    height: 36,
    marginRight: 10,
  },
  symbol: {
    fontSize: 28,
    marginRight: 10,
    color: Colors.dark.text,
  },
  currencyCode: {
    color: Colors.dark.text,
    fontSize: 18,
    fontWeight: '500',
    marginRight: 6,
  },
  dropdownIcon: {
    color: Colors.dark.text,
    fontSize: 14,
    marginTop: 2,
  },
  amount: {
    color: Colors.dark.text,
    fontSize: 56,
    fontWeight: '200',
    letterSpacing: -1,
    marginBottom: 16,
  },
  balanceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  balanceLabel: {
    color: Colors.dark.textMuted,
    fontSize: 15,
  },
  balanceValue: {
    color: Colors.dark.textMuted,
    fontSize: 15,
  },
});
