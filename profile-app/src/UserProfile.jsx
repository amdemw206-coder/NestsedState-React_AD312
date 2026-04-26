import { useState } from 'react'; 

export function UserProfile () {
    const [userProfile, setUserProfile] = useState({
    name: 'John',
    email: 'johnman123@gmail.com',
    address: { street: '123 Ilivehere st', city: 'Seattle', country: 'USA' }
})
    const [input, setInput] = useState({
      street: "", city: "", country: ""   
    })

function updateAddress(newStreet, newCity, newCountry) {
    
    setUserProfile({
        ...userProfile, 
        address: {...userProfile.address, 
            street: newStreet, 
            city: newCity, 
            country: newCountry} 
    })
    }

    return(
    <>
        <label> Enter Street: 
        <input 
            value = {input.street} 
            onChange={e => setInput({...input, street: e.target.value})}
        />
        </label>

        <label> Enter City: 
        <input 
            value = {input.city} 
            onChange={e => setInput({...input, city: e.target.value})}
        />
        </label>

        <label> Enter Country: 
        <input 
            value = {input.country} 
            onChange={e => setInput({...input, country: e.target.value})}
        />
        </label>

        <button onClick={() => updateAddress(input.street, input.city, input.country)}>Save Changes</button>

        <h3>Current Information:</h3>
        <p>{userProfile.name} lives in {userProfile.address.street}, {userProfile.address.city}, {userProfile.address.country}</p>
        
    </>
        
    )
}