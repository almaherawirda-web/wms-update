export interface DropdownItem {
  uuid: string;
  name?: string;
  abbreviation?: string;
  number?: string;
  production_number?: string;
}

export const DropdownList = (data: DropdownItem[]) => {
  const list: { value: string; label: string }[] = [];

  if (data.length > 0) {
    for (const value of data) {
      list.push({
        value: value.uuid,
        label:
          value.name ||
          value.abbreviation ||
          value.number ||
          value.production_number ||
          "",
      });
    }
  }

  return list;
};

export default DropdownList;
