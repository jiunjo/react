// App.jsx - 메인 컴포넌트 (실제 UI를 만드는 곳)
import React, { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)
  const [name, setName] = useState('')

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>🎉 Button Click Counter!</h1>
      
      <div style={{ margin: '20px 0' }}>
        <input 
          type="text" 
          placeholder="이름을 입력하세요"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ padding: '10px', margin: '10px' }}
        />
        {name && <p>안녕하세요, {name}님! 👋</p>}
      </div>

      <div style={{ margin: '20px 0' }}>
        <button 
          onClick={() => setCount(count + 1)}
          style={{ 
            padding: '10px 20px', 
            fontSize: '16px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          클릭하세요! 🚀
        </button>
        <p>클릭 횟수: <strong>{count}</strong>번</p>
      </div>
    </div>
  )
}

export default App
