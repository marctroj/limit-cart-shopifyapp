// @ts-check

/**
 * @typedef {import("../generated/api").CartValidationsGenerateRunInput} CartValidationsGenerateRunInput
 * @typedef {import("../generated/api").CartValidationsGenerateRunResult} CartValidationsGenerateRunResult
 */

/**
 * @param {CartValidationsGenerateRunInput} input
 * @returns {CartValidationsGenerateRunResult}
 */
export function cartValidationsGenerateRun(input) {
  const errors = [];

  for (const line of input.cart.lines) {
    const product = line.merchandise.product;

    if (product.metafield) {
      const limit = parseInt(product.metafield.value, 10);

      if (!isNaN(limit) && line.quantity > limit) {
        errors.push({
          message: `You can only purchase up to ${limit} units of this product.`,
          target: "$.cart"
        });
      }
    }
  }

  const operations = [
    {
      validationAdd: {
        errors
      },
    },
  ];

  return { operations };
};