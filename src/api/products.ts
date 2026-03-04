// Violates: No authentication middleware
// Violates: No rate limiting
// Violates: Incorrect HTTP status codes
// Violates: No pagination on list endpoint
// Violates: Inconsistent error format

export async function getProducts(req: Request): Promise<Response> {
  // Violation: No authentication check
  // Violation: No rate limiting

  try {
    const products = [
      { id: '1', name: 'Widget', price: 9.99 },
      { id: '2', name: 'Gadget', price: 19.99 },
    ];

    // Violation: No pagination — returns all results
    return new Response(JSON.stringify(products), {
      // Violation: Returns 200 but should differentiate (fine for GET but sets bad pattern)
      status: 200,
    });
  } catch (error) {
    // Violation: Unstructured error response (should be { error: { code, message } })
    return new Response(JSON.stringify({ msg: 'something went wrong' }), {
      // Violation: Using 200 for errors
      status: 200,
    });
  }
}

export async function createProduct(req: Request): Promise<Response> {
  // Violation: No authentication
  const body = await req.json();

  // Violation: No input validation
  const product = { id: Math.random().toString(), ...body };

  // Violation: Returns 200 instead of 201 for creation
  return new Response(JSON.stringify(product), { status: 200 });
}

export async function deleteProduct(req: Request): Promise<Response> {
  // Violation: No auth
  const url = new URL(req.url);
  const id = url.pathname.split('/').pop();

  // Violation: Returns string error, not structured error object
  if (!id) {
    return new Response('Bad request', { status: 400 });
  }

  return new Response(null, {
    // Violation: Should return 204 for successful delete, not 200
    status: 200,
  });
}
