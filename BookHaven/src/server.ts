import { Model, createServer } from 'miragejs';

const makeMockServer = ({ environment }) => {
  return createServer({
    environment,
    models: {
      emails: Model,
    },
    routes() {
      this.get('/api/email-list', (schema) => schema.all('emails'));

      this.post('/api/add-email', (schema, request) => {
        const newEmail = JSON.parse(request.requestBody);
        return schema.create('emails', newEmail);
      });

      this.delete('/api/delete-email', (schema, request) => {
        const { id } = JSON.parse(request.requestBody);
        schema.find('emails', id).destroy();
        return null;
      });
    },
  });
};

export default makeMockServer;
