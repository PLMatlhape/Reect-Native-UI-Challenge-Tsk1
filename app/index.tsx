import React, { useState } from 'react';
import {
    Image,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import CurrencyCard from '../components/CurrencyCard';
import SwapButton from '../components/SwapButton';
import { Colors } from '../constants/Colors';

export default function Index() {
  const [ethAmount, setEthAmount] = useState('12,695');
  const [usdAmount, setUsdAmount] = useState('43,937.4');
  const [ethBalance] = useState(293.0187);
  const [usdBalance] = useState(12987.21);
  const [exchangeRate] = useState(3461.02);

  const handleSwap = () => {
    // Swap logic would go here
    console.log('Swap currencies');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Exchange</Text>
        <TouchableOpacity style={styles.notificationButton}>
          <View style={styles.notificationDot} />
          <Image 
            source={require('../assets/images/reminder-50.png')}
            style={styles.notificationIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>

      {/* Main Content */}
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* ETH Card */}
        <CurrencyCard
          symbol="eth"
          currencyCode="ETH"
          amount={ethAmount}
          balance={ethBalance}
        />

        {/* Swap Button */}
        <SwapButton onPress={handleSwap} />

        {/* USD Card */}
        <CurrencyCard
          symbol="$"
          currencyCode="USD"
          amount={usdAmount}
          balance={usdBalance}
        />

        {/* Exchange Rate */}
        <Text style={styles.exchangeRate}>
          1 ETH = {exchangeRate.toLocaleString()} USD
        </Text>

        {/* Buy Button */}
        <TouchableOpacity style={styles.buyButton}>
          <Text style={styles.buyButtonText}>Buy ETH</Text>
        </TouchableOpacity>

        {/* Transaction Details */}
        <View style={styles.details}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Estimate fee</Text>
            <Text style={styles.detailValue}>4.28 usd</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>You will recieve</Text>
            <Text style={styles.detailValue}>43,941.68 USD</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Spread</Text>
            <Text style={styles.detailValue}>0.2%</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Gas fee</Text>
            <Text style={styles.detailValue}>0.0045 ETH</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 12,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  backIcon: {
    color: Colors.dark.text,
    fontSize: 30,
    fontWeight: '400',
  },
  title: {
    color: Colors.dark.text,
    fontSize: 17,
    fontWeight: '500',
  },
  notificationButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-end',
    position: 'relative',
  },
  notificationIcon: {
    width: 28,
    height: 28,
    tintColor: '#a78bca',
  },
  notificationDot: {
    position: 'absolute',
    top: 8,
    right: 4,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.dark.primary,
    zIndex: 1,
  },
  exchangeRate: {
    color: Colors.dark.text,
    fontSize: 13,
    textAlign: 'center',
    marginVertical: 24,
    fontWeight: '400',
  },
  buyButton: {
    backgroundColor: Colors.dark.buttonBackground,
    borderRadius: 30,
    paddingVertical: 20,
    alignItems: 'center',
    marginBottom: 28,
    marginHorizontal: 4,
  },
  buyButtonText: {
    color: Colors.dark.buttonText,
    fontSize: 17,
    fontWeight: '600',
  },
  details: {
    gap: 14,
    paddingHorizontal: 4,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailLabel: {
    color: Colors.dark.textMuted,
    fontSize: 15,
    fontWeight: '400',
  },
  detailValue: {
    color: Colors.dark.text,
    fontSize: 15,
    fontWeight: '400',
  },
});
