import { View } from "react-native";
import { useEffect, useState } from "react";
import { FormHelperElementType } from "../types";
import TextInputAtom from "../ui/atoms/TextInputAtom";

const FormHelper = (props: {
  elements: FormHelperElementType[];
  onFormChange: (data: unknown) => void;
}) => {
  const [data, setData] = useState<any>({});

  function handleValueChange(prop: string, value: string): void {
    const newData = {
      ...data,
      [prop]: value,
    };

    setData(newData);
    props.onFormChange(newData);
  }

  useEffect(() => {
    const keys: string[] = props.elements.map(
      (element: FormHelperElementType) => element.name
    );

    const newData: any = {};
    for (const key of keys) {
      newData[key] = props.elements.find(
        (element: FormHelperElementType) => element.name === key
      )?.value;
    }

    setData(newData);
    props.onFormChange(newData);
  }, []);

  return (
    <View>
      {props.elements.map((element: FormHelperElementType) => (
        <TextInputAtom
          key={element.name}
          placeholder={element.label}
          value={data[element.name]}
          type={element.type}
          onValueChange={(value) => handleValueChange(element.name, value)}
        />
      ))}
    </View>
  );
};

export default FormHelper;
