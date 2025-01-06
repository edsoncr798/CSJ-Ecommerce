export const onlyNumber = (event: KeyboardEvent) => {
  const keyCode = event.keyCode ? event.keyCode : event.which;
  const target = event.target as HTMLInputElement;
  if ((keyCode < 48 || keyCode > 57) && (keyCode !== 46 || target.value.includes('.'))) {
    // 48-57 are the key codes for numbers 0-9 and 46 is the key code for dot
    event.preventDefault();
  }
};