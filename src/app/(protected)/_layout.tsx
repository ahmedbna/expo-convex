import { View } from 'react-native';
import { Slot, Redirect } from 'expo-router';
import { Authenticated, Unauthenticated, AuthLoading } from 'convex/react';
import { useColor } from '@/hooks/useColor';
import { Spinner } from '@/components/ui/spinner';

export default function ProtectedLayout() {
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
        <Redirect href='/(public)/auth' />
      </Unauthenticated>

      <Authenticated>
        <Slot />
      </Authenticated>
    </>
  );
}
