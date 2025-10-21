import { useState } from 'react';
import './App.css';

function Profile() {
  const name = 'Katherine Johnson'; 
  const gender = 'male';
  const [message, setMessage] = useState(`I'm ${gender}`);

  const handleClick = () => {
    setMessage('Joke lang, babae po ako 😆');
  };

  return (
    <div className='NewProfile'>
      <img src="https://i.imgur.com/MK3eW3Am.jpg" alt="profile" className='avatar' />
      <h1>Hello po! I'm {name}. {message}</h1>
      <button onClick={handleClick} className='funButton'>Click this</button>
    </div>
  );
}

export default Profile;