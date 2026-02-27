import { useState } from 'react';
import { addUser } from '../services/api';

function AddUser() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const submitHandler = async () => {
    await addUser({ name, email });
    setName('');
    setEmail('');
  };

  return (
    <>
      <input
        placeholder="Name"
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <input
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />
      <button onClick={submitHandler}>Add User</button>
    </>
  );
}

export default AddUser;
