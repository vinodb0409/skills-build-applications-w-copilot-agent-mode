import { useEffect, useState } from 'react'
import { fetchCollection } from '../api.js'

function displayValue(value) {
  if (value === null || value === undefined || value === '') return '—'
  if (typeof value === 'object') return JSON.stringify(value)
  return String(value)
}

export default function CollectionPage({ eyebrow, title, description, endpoint }) {
  const [records, setRecords] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    fetchCollection(endpoint, controller.signal)
      .then((items) => {
        setRecords(items)
        setStatus('ready')
      })
      .catch((requestError) => {
        if (requestError.name === 'AbortError') return
        setError(requestError.message)
        setStatus('error')
      })

    return () => controller.abort()
  }, [endpoint])

  const columns = [...new Set(records.flatMap((record) => Object.keys(record || {})))].slice(0, 6)

  return (
    <section className="page-section data-page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p className="lede">{description}</p>
        </div>
        <div className="record-count"><strong>{records.length.toString().padStart(2, '0')}</strong><span>records</span></div>
      </div>

      <div className="data-panel">
        {status === 'loading' && <div className="state-message"><span className="loader" />Loading {endpoint}...</div>}
        {status === 'error' && <div className="state-message state-error"><strong>Could not load this view.</strong><span>{error}</span></div>}
        {status === 'ready' && records.length === 0 && <div className="state-message"><strong>No records yet.</strong><span>When the API has data, it will appear here.</span></div>}
        {status === 'ready' && records.length > 0 && (
          <div className="table-scroll">
            <table className="data-table">
              <thead><tr>{columns.map((column) => <th key={column}>{column.replaceAll('_', ' ')}</th>)}</tr></thead>
              <tbody>{records.map((record, index) => <tr key={record._id || record.id || index}>{columns.map((column) => <td key={column}>{displayValue(record[column])}</td>)}</tr>)}</tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  )
}