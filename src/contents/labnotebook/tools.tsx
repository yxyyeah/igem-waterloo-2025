export function gap(x?: string) {
  return <div style={{ marginTop: x ?? "40px" }} />;
}

export function list(points: string[]) {
  return (
    <ul className="list-disc space-y-4" style={{ paddingLeft: "40px" }}>
      {points.map((x) => (
        <li>{x}</li>
      ))}
    </ul>
  );
}

class List {
  text: string;
  children: List[];

  constructor(text: string, children: List[]) {
    this.text = text;
    this.children = children;
  }
}

export function makeListObject(text: string, children?: List[]) {
  return new List(text, children ?? []);
}

export function formatList(list: List[], level: number = 0): JSX.Element {
  return (
    <ul className={`list-disc space-y-2 ${level > 0 ? `pl-${level * 5}` : ""}`}>
      {list.map((item, index) => (
        <li key={index}>
          {item.text}
          {item.children.length > 0 && (
            <div className="mt-2">{formatList(item.children, level + 1)}</div>
          )}
        </li>
      ))}
    </ul>
  );
}
