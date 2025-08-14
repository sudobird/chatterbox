import React from 'react';
import { useTypedNavigation } from 'utils/use-navigation';
import TouchIcon from './touch-icon';

export default function GoBack() {
  const nav = useTypedNavigation();

  return (
    <TouchIcon onPress={nav.goBack} iconSource='chevron-left' />
  );
}