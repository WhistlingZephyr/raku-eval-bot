import "tio.js";

declare module "tio.js" {
	export default function (
		code: string,
		options?: TioOptions,
	): Promise<TioResponse>;
}
