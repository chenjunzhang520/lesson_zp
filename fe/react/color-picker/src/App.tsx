import { useState } from 'react';
import ColorBrower from './components/ColorBrower';
import { type Color } from './model/color';
import ColorPicker from './components/ColorPicker';
import MemberTable from './components/MemberTable';


function App() {
  // ts 适合大型项目开发， 代码量大，
  const [color, setColor] = useState<Color>({red: 20, green: 40, blue: 180});
  return (
    <>
      <ColorPicker color={color} onColorUpdated={setColor} />
      <ColorBrower color={color} />
      <MemberTable />
    </>
  )
}
export default App;