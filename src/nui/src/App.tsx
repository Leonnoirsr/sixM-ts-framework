import { Panel } from "./components/Panel";
import { useNuiVisible } from "./lib/useNuiVisible";

export default function App() {
  const preview = useNuiVisible("preview");

  if (import.meta.env.DEV) {
    if (!preview.visible) {
      return null;
    }

    return (
      <div className="preview">
        <Panel title="NUI preview" onClose={() => void preview.close()}>
          Add feature panels in <code>src/nui/src/App.tsx</code>.
        </Panel>
      </div>
    );
  }

  return null;
}
