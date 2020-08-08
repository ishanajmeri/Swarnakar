import React, { Component } from 'react';
import ListingsFilterComponent from '../components/ListingsFilterComonent.web';

const ListingsFilter = props => {
  const filter = {};
  return (
    <>
      <ListingsFilterComponent filter={filter} {...props} />
    </>
  );
};

export default ListingsFilter;
