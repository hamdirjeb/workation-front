import {Component, OnInit} from '@angular/core';
import {WorkationService} from "./swagger/generated/services/workation.service";
import {WorkationDto} from "./swagger/generated/models/workation-dto";


@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss']

})
export class AppComponent implements OnInit {

    workations: Array<WorkationDto> = [];


    constructor(
        private workationService: WorkationService,
    ) {
    }

    ngOnInit() {
        this.getAllWorkations();
    }


    private getAllWorkations() {
        this.workationService.getAll().subscribe((res) => {
            this.workations = res;
        });
    }
}
