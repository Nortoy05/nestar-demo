import { ApolloClient, HttpLink, InMemoryCache, from } from "@apollo/client";
import { onError } from "@apollo/client/link/error";
import { API_URL } from "../libs/config";

const errorLink = onError(({ graphQLErrors, networkError, operation }) => {
  graphQLErrors?.forEach(({ message }) =>
    console.warn(`[GraphQL error] ${operation.operationName}: ${message}`)
  );
  if (networkError) {
    console.warn(`[Network error] ${operation.operationName}: ${networkError.message}`);
  }
});

const httpLink = new HttpLink({ uri: `${API_URL}/graphql` });

const apolloClient = new ApolloClient({
  link: from([errorLink, httpLink]),
  cache: new InMemoryCache(),
});

export default apolloClient;
