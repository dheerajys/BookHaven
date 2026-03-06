import { AccordionGroup, AccordionItem } from './Accordion';

const accordions = [
  {
    variant: 'outlined',
    accordionSummaryProps: {
      title: 'Accordion 1',
      subtitle: 'example subitle',
    },
    children: 'Lorem ipsum dolor...',
  },
  {
    variant: 'outlined',
    accordionSummaryProps: {
      title: 'Accordion 2',
    },
    children: 'Lorem ipsum dolor...',
  },
];

<AccordionGroup variant='outlined'>
  {accordions.map((accordion, id) => (
    <AccordionItem key={id} {...accordion} />
  ))}
</AccordionGroup>;