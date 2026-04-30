import { View } from 'react-native';
import { Slot, Redirect } from 'expo-router';
import { Authenticated, Unauthenticated, AuthLoading } from 'convex/react';
import { useColor } from '@/hooks/useColor';
import { Spinner } from '@/components/ui/spinner';

export default function PublicLayout() {
  const text = useColor('text');
  const background = useColor('background');

  return (
    <>
      <AuthLoading>
        <View
          style={{
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: background,
          }}
        >
          <Spinner color={text} />
        </View>
      </AuthLoading>

      <Unauthenticated>
        <Slot />
      </Unauthenticated>

      <Authenticated>
        <Redirect href='/(protected)/(tabs)/home' />
      </Authenticated>
    </>
  );
}
