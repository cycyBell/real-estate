import { createContext, useContext, useState } from "react";

type Theme = 'dark' | 'light' | 'system';
const ThemeContext = createContext<Theme>('system');
const useGetTheme = () => useContext(ThemeContext);

type PanelProps={
    title: string;
    children: React.ReactNode;
};

export default function MyApp(){
    const [theme, setTheme] = useState<Theme>('light');

    return(
        <ThemeContext value={theme}>
            <Form>
                <label>
                    <input 
                        type="checkbox" 
                        checked={theme==='dark'}
                        onChange={e => {
                            setTheme(e.target.checked ? 'dark' : 'light')
                        }}
                    />
                    Use dark mode
                </label>
            </Form>
        </ThemeContext>
    );
}

const Form = ({ children }: {children: React.ReactNode})=>{
    return(
        <Panel title="Welcome">
            <Button>Sign Up</Button>
            <Button>Log In</Button>
        </Panel>
    );
}

function Panel({ title, children }: PanelProps) {
  const theme = useContext(ThemeContext);
  const className = 'panel-' + theme;
  return (
    <section className={className}>
      <h1>{title}</h1>
      {children}
    </section>
  )
}

function Button({ children }: {children: React.ReactNode}) {
  const theme = useContext(ThemeContext);
  const className = 'button-' + theme;
  return (
    <button className={className}>
      {children}
    </button>
  );
}