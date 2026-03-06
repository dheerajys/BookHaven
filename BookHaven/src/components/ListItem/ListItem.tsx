import React from 'react';
import styled from '@emotion/styled';
import { Button, COLORS, Typography } from 'pvs-design-system';

interface ListItemProps {
  title: string;
  onDelete: () => void;
}

const Wrapper = styled.div(() => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '8px 12px',
  borderBottom: `1px solid ${COLORS.gray[200]}`,
}));

const ListItem: React.FC<ListItemProps> = ({ title, onDelete }) => {
  return (
    <Wrapper>
      <Typography variant="p-md">{title}</Typography>
      <Button
        id={`button_delete_email_item_${title}`}
        variant="text"
        onClick={onDelete}
      >
        Delete
      </Button>
    </Wrapper>
  );
};

export default ListItem;
