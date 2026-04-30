import { NativeTabs } from 'expo-router/unstable-native-tabs';

export default function TabsLayout() {
  return (
    <NativeTabs minimizeBehavior='onScrollDown' labelVisibilityMode='labeled'>
      <NativeTabs.Trigger name='home' disableTransparentOnScrollEdge>
        <NativeTabs.Trigger.Icon
          sf={{ default: 'house', selected: 'house.fill' }}
          md='home'
        />
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name='profile' disableTransparentOnScrollEdge>
        <NativeTabs.Trigger.Icon
          sf={{ default: 'person', selected: 'person.fill' }}
          md='person'
        />
        <NativeTabs.Trigger.Label>Profile</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>

      {/* <NativeTabs.Trigger
        name='search'
        role='search'
        disableTransparentOnScrollEdge
      >
        <NativeTabs.Trigger.Icon sf='magnifyingglass' md='search' />
        <NativeTabs.Trigger.Label>Search</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger> */}
    </NativeTabs>
  );
}
