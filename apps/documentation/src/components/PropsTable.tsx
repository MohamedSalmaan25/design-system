interface PropDef {
  name: string
  type: string
  default?: string
  description: string
}

interface Props {
  props: PropDef[]
}

export function PropsTable({ props: propList }: Props) {
  return (
    <div className="doc-props-table-wrap">
      <table className="doc-props-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Type</th>
            <th>Default</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          {propList.map(p => (
            <tr key={p.name}>
              <td>{p.name}</td>
              <td><span className="doc-prop-type">{p.type}</span></td>
              <td>{p.default ? <span className="doc-prop-default">{p.default}</span> : '-'}</td>
              <td>{p.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}