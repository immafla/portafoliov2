export interface Employment {
	jobTitle: string;
	period: string;
    companyLogo: string;
    urlSite: string;
	functions: Functions[];
	stackDev: any[];
	jobPosition?: any[]
	proyects: string[];
	colorTheme: (value:number) => string;
}

export interface Employe {
	firstName: string;
	lastName: string;
	profesion: string;
	aboutMe: string;
}

interface Functions {
	function: string;
	descriptions: string[];
}