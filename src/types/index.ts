export type CmdHistory = {
	cmd: string;
	Component: () => React.ReactElement;
	time: string;
};