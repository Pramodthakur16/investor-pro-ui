import React from 'react';
import { View, StyleSheet, Image, ImageSourcePropType } from 'react-native';
import { AppText } from './AppText';
import { Colors } from '@theme';

interface AvatarProps {
  size?: number;
  initials?: string;
  source?: ImageSourcePropType;
}

export const Avatar: React.FC<AvatarProps> = ({ size = 40, initials, source }) => {
  const containerStyle = {
    width: size,
    height: size,
    borderRadius: size / 2,
  };

  if (source) {
    return <Image source={source} style={[styles.container, containerStyle]} />;
  }

  return (
    <View style={[styles.container, styles.placeholder, containerStyle]}>
      {initials && (
        <AppText
          style={{ color: Colors.text.gold, fontSize: size * 0.4, fontWeight: '600' }}
        >
          {initials}
        </AppText>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border.gold,
  },
  placeholder: {
    backgroundColor: Colors.accent.goldMuted,
  },
});
