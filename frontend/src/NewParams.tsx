function NewParams({id,name,username}:{id:number, name:string, username: string}){


    return(
        <div>
            <p>Welcome!!!</p>
            <p>ID: {id}</p>
            <p>Name: {name}</p>
            <p>Username: {username}</p>
        </div>
    )

}

export default NewParams;