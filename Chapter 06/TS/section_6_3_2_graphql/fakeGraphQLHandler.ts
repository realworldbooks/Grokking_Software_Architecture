/**
 * THE FAKE ENDPOINT.
 * Intercepts the HTTP call and returns our precise GraphQL JSON response.
 */
class FakeGraphQLHandler {
  /**
   * Simulates an asynchronous HTTP POST request.
   * @param url - The endpoint being called.
   * @param payload - The GraphQL query wrapped in JSON.
   * @returns A promise resolving to the precise JSON response.
   */
  async post(url: string, payload: string) {
    // The exact JSON response. Notice there is NO over-fetching here!
    const jsonResponse = `{
          "data": {
            "chipItem": { "name": "Salt & Vinegar Chips" },
            "sodaItem": { "price": 1.50 }
          }
        }`;
    return jsonResponse;
  }
}

export default FakeGraphQLHandler;
