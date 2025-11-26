import { Icon, Label, NativeTabs } from 'expo-router/unstable-native-tabs';

export default function TabLayout() {
  return (
    <NativeTabs>
      <NativeTabs.Trigger name="explore">
        <Label>Live</Label>
        <Icon sf="antenna.radiowaves.left.and.right" drawable="btn_radio" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="index">
        <Label>Inbox</Label>
        <Icon sf="tray.fill" drawable="ic_input_add" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="animations">
        <Icon sf="gear" drawable="ic_menu_manage" />
        <Label>Settings</Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
