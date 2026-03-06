import React from 'react';
import { vi, describe, it, expect } from 'vitest';
import { screen, render, fireEvent } from '@testing-library/react';
import ListItem from './ListItem';

describe('ListItem component', () => {
  it('renders ListItem component', () => {
    const onDeleteMock = vi.fn();
    render(<ListItem title="Test Item" onDelete={onDeleteMock} />);

    const titleElement = screen.getByText('Test Item');
    const deleteButton = screen.getByText('Delete');

    expect(titleElement).toBeInTheDocument();
    expect(deleteButton).toBeInTheDocument();
  });

  it('calls onDelete when delete button is clicked', () => {
    const onDeleteMock = vi.fn();
    render(<ListItem title="Test Item" onDelete={onDeleteMock} />);

    const deleteButton = screen.getByText('Delete');
    fireEvent.click(deleteButton);

    expect(onDeleteMock).toHaveBeenCalledTimes(1);
  });

  it('matches snapshot', () => {
    const onDeleteMock = vi.fn();
    const { asFragment } = render(
      <ListItem title="Test Item" onDelete={onDeleteMock} />
    );

    expect(asFragment()).toMatchSnapshot();
  });
});
