export interface NavPoint {
    nav: number;
    nav_date: string;
}

export interface SchemeDetails {
    scheme_name: string;
    amc_image_icons: string;
    nav_value: number;
    one_year_return: number;
    riskometer_value: string; // "Very High"
    nav_json: NavPoint[];
    mf_sector_details: {
        sector_name: string;
        percentage_assets: number;
    }[];
}