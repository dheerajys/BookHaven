import React, { useEffect } from 'react';
import { Typography } from 'pvs-design-system';
import { useDeleteEmailMutation, useGetEmailListQuery } from 'api';
import ListItem from 'components/ListItem/ListItem';

const EmailList = () => {
  const { data, isLoading, refetch } = useGetEmailListQuery(null);
  const [deleteEmail, { reset }] = useDeleteEmailMutation();

  useEffect(() => {
    refetch();
    reset();
  }, [refetch, reset]);

  const onDeleteHandler = async (email) => {
    try {
      await deleteEmail(email).unwrap();
    } catch (error) {
      console.error('Can not delete:', error);
    }
  };

  return (
    <>
      <Typography variant="h1" margin="16px 0">
        Email list
      </Typography>
      {isLoading && <Typography variant="p-md">Loading...</Typography>}
      {data?.emails.map((item) => (
        <ListItem
          key={item.email}
          title={item.email}
          onDelete={() => onDeleteHandler(item)}
        />
      ))}
      {data?.emails.length === 0 && (
        <Typography variant="p-md">
          Email list empty. Please add new one
        </Typography>
      )}
    </>
  );
};

export default EmailList;
