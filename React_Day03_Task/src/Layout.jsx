import React, { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import './styles/layout.css';
import Result from './components/Result';
import NoData from './components/NoData';
import LoadingGif from './assets/Loading.gif';

export default function Layout() {
    const [status,setStatus]= useState('idle');
    const inputRef = useRef(null);
    const [users,setUsers] = useState([]);
    const [query,setQuery] = useState('');

    const getUsers = async(searchTerm)=>{
        setStatus('loading')
        try {
            const response = await axios.get(`https://jsonplaceholder.typicode.com/users`);
            const filtered = response.data.filter(user =>
                            user.name.toLowerCase().includes(searchTerm.toLowerCase()));
            
            setTimeout(() => {
                if (filtered.length > 0) {
                    setUsers(filtered);
                    setStatus('done');
                } else {
                    setUsers([]);
                    setStatus('no-result');
                }
            }, 1000);
        } catch (error) {
            console.log(error);
            setTimeout(() => {
                setUsers([]);
                setStatus('no-result');
            }, 1000);
        }
    }
    
    const handleSearch = () => {
        if (query.trim() === '') return;
        getUsers(query);
    };

    useEffect(() => {
        inputRef.current.focus();
    }, []);

    useEffect(() => {
    if (query.trim()) {
        getUsers(query);
    }
    }, [query]);

  return (
    <div className="container">
        <div className="search-box">
            <input ref={inputRef} type="text" placeholder="Search by name..." value={query} onChange={(e) => setQuery(e.target.value)}/>

            <button onClick={handleSearch}>Search</button>
        </div>
        <h1>عدد المستخدمين:{users.length}</h1>
        <div className="results">
            {status === 'idle' && <NoData message="إبدأ بالبحث للحصول على نتائج" />}
            {status === 'loading' && <img src={LoadingGif} alt="Loading..." className="loading" />}
            {status === 'no-result' && <NoData message="لم يتم العثور على نتائج" />}
            {status === 'done' && <Result users={users} />}
        </div>
    </div>
  )
}
