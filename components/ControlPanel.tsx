import React from 'react';
import { MoodPreset } from '../types';
import { MoodSelector } from './control-panel/MoodSelector';
import { CustomItemInput } from './control-panel/CustomItemInput';
import { ActionButtons } from './control-panel/ActionButtons';

interface ControlPanelProps {
  selectedMood: MoodPreset;
  onMoodChange: (mood: MoodPreset) => void;
  customItem: string;
  onCustomItemChange: (item: string) => void;
  onSubmit: () => void;
  onReset: () => void;
  isLoading: boolean;
  isImageUploaded: boolean;
}

export const ControlPanel: React.FC<ControlPanelProps> = (props) => {
  return (
    <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800 space-y-6">
      <MoodSelector
        selectedMood={props.selectedMood}
        onMoodChange={props.onMoodChange}
      />
      <CustomItemInput
        customItem={props.customItem}
        onCustomItemChange={props.onCustomItemChange}
      />
      <ActionButtons
        onSubmit={props.onSubmit}
        onReset={props.onReset}
        isLoading={props.isLoading}
        isImageUploaded={props.isImageUploaded}
      />
    </div>
  );
};
