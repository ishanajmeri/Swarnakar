import React, {Component} from 'react';
import ListingsFilterComponent from '../components/ListingsFilterComonent.web';


const ListingsFilter = (props) =>{
    return(
        <>
        <ListingsFilterComponent {...props}/>
        </>

    );
} 

export default ListingsFilter;