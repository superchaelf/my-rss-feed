export interface IFeedsResult {

    title : string;
    link: string;
    pubDate : string;

}
export interface IFeed {
    id : string;
    feedName : string;
    feedUrl : string;
    feedPeriodicity : number;
    feedPeriodicityUnit : string;
    feeds? : IFeedsResult[];

}

export class Feed implements IFeed{
    id: string;
    feedName: string;
    feedUrl: string;
    feedPeriodicity: number;
    feedPeriodicityUnit: string;

    constructor(id: string, feedName: string, feedUrl: string, feedPeriodicity: number, feedPeriodicityUnit: string){
        this.id = id;
        this.feedName = feedName;
        this.feedUrl = feedUrl;
        this.feedPeriodicity = feedPeriodicity;
        this.feedPeriodicityUnit = feedPeriodicityUnit;
    }
}
