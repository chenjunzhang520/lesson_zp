import { useTheme } from '../hooks/useTheme';

function Child() {
  const theme = useTheme();
  console.log(theme);

  return (
    <>
      <h2>Child</h2>
      <button className={theme}>按钮{theme}</button>
    </>
  )
}

export default Child