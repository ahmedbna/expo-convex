import { Redirect } from 'expo-router';
import { Authenticated, Unauthenticated } from 'convex/react';

export default function Index() {
  return (
    <>
      <Authenticated>
        <Redirect href='/(protected)/(tabs)/home' />
      </Authenticated>

      <Unauthenticated>
        <Redirect href='/(public)/auth' />
      </Unauthenticated>
    </>
  );
}
