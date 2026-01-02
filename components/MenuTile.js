
// import { MaterialCommunityIcons } from '@expo/vector-icons';
// import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// interface MenuTileProps {
//   icon: string;
//   label: string;
//   color: string;
//   size: number;
//   onPress?: () => void;
// }

// export default function MenuTile({ icon, label, color, size, onPress }: MenuTileProps) {
//   return (
//     <TouchableOpacity 
//       style={[styles.container, { width: size, height: size }]} 
//       onPress={onPress}
//       activeOpacity={0.7}
//     >
//       <View style={[styles.iconContainer, { backgroundColor: color }]}>
//         <MaterialCommunityIcons name={icon} size={size * 0.3} color="#FFF" />
//       </View>
//       <Text style={styles.label} numberOfLines={2}>
//         {label}
//       </Text>
//     </TouchableOpacity>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     alignItems: 'center',
//     justifyContent: 'center',
//     margin: 8,
//   },
//   iconContainer: {
//     width: '70%',
//     height: '70%',
//     borderRadius: 20,
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom: 8,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.3,
//     shadowRadius: 8,
//     elevation: 6,
//   },
//   label: {
//     color: '#FFFFFF',
//     fontSize: 14,
//     fontWeight: '600',
//     textAlign: 'center',
//     marginTop: 4,
//   },
// });









import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface MenuTileProps {
  icon: string;
  label: string;
  color: string;
  size: number;
  onPress?: () => void;
  isVerySmallScreen?: boolean;
  isSmallScreen?: boolean;
}

export default function MenuTile({ 
  icon, 
  label, 
  color, 
  size, 
  onPress, 
  isVerySmallScreen = false, 
  isSmallScreen = false 
}: MenuTileProps) {
  
  const getIconSize = () => {
    if (isVerySmallScreen) return size * 0.25;
    if (isSmallScreen) return size * 0.28;
    return size * 0.3;
  };

  const getFontSize = () => {
    if (isVerySmallScreen) return 10;
    if (isSmallScreen) return 12;
    return 14;
  };

  const getBorderRadius = () => {
    if (isVerySmallScreen) return 12;
    if (isSmallScreen) return 16;
    return 20;
  };

  return (
    <TouchableOpacity 
      style={[styles.container, { width: size, height: size }]} 
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={[
        styles.iconContainer, 
        { 
          backgroundColor: color,
          borderRadius: getBorderRadius()
        }
      ]}>
        <MaterialCommunityIcons 
          name={icon} 
          size={getIconSize()} 
          color="#FFF" 
        />
      </View>
      <Text style={[
        styles.label, 
        { fontSize: getFontSize() }
      ]} numberOfLines={2}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    margin: 4, // Reduced margin for very small screens
  },
  iconContainer: {
    width: '70%',
    height: '70%',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6, // Reduced margin
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 4,
  },
  label: {
    color: '#FFFFFF',
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 2, // Reduced margin
    lineHeight: 14,
  },
});