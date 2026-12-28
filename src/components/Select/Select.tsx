import { createListCollection, Portal, Select as ChakraSelect } from "@chakra-ui/react";
import type { ReactNode } from "react";

type SelectOption = {
  value: string;
  label: string;
  content?: ReactNode;
};

type SelectProps = {
  label: string;
  isLabelHidden?: boolean;
  options: SelectOption[];
  value: SelectOption["value"];
  onSelect: (value: SelectOption["value"]) => void;
};

export const Select = ({ label, isLabelHidden, options, value, onSelect }: SelectProps) => (
  <ChakraSelect.Root
    collection={createListCollection({
      items: options.map((option) => ({ value: option.value, label: option.label })),
    })}
    value={[value]}
    onValueChange={({ value: [selectedValue] }) => onSelect(selectedValue)}
  >
    <ChakraSelect.Label srOnly={isLabelHidden}>{label}</ChakraSelect.Label>
    <ChakraSelect.Control>
      <ChakraSelect.Trigger>
        <ChakraSelect.ValueText>
          {options.find((option) => option.value === value)?.content}
        </ChakraSelect.ValueText>
      </ChakraSelect.Trigger>
      <ChakraSelect.IndicatorGroup>
        <ChakraSelect.Indicator />
      </ChakraSelect.IndicatorGroup>
    </ChakraSelect.Control>
    <Portal>
      <ChakraSelect.Positioner>
        <ChakraSelect.Content>
          {options.map((option) => (
            <ChakraSelect.Item key={option.value} item={option}>
              <ChakraSelect.ItemText>{option.content ?? option.label}</ChakraSelect.ItemText>
              <ChakraSelect.ItemIndicator />
            </ChakraSelect.Item>
          ))}
        </ChakraSelect.Content>
      </ChakraSelect.Positioner>
    </Portal>
  </ChakraSelect.Root>
);
