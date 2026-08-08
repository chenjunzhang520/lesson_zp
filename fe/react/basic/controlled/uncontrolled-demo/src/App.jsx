import { 
  ControlledInput,  
  RegisterForm, 
  CommentBox, 
  UncontrolledInput,
  LoginForm
 } from './components'

function App () {
  return (
    <>
      <ControlledInput />
      <UncontrolledInput />
      <CommentBox />
      <RegisterForm />
      <LoginForm />
    </>
  )
}

export default App