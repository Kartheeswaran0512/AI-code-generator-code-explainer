// import { Component } from '@angular/core';
// import { RouterOutlet } from '@angular/router';

// @Component({
//   selector: 'app-root',
//   standalone: true,
//   imports: [RouterOutlet],
//   templateUrl: './app.component.html',
//   styleUrl: './app.component.css'
// })
// export class AppComponent {
//   title = 'CodeSandbox';
// }
import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  template: `
    <h2>AI Code Explainer</h2>

    <label>Language:</label>
    <select [(ngModel)]="language">
      <option>C++</option>
      <option>Python</option>
      <option>JavaScript</option>
    </select>

    <br /><br />

    <textarea
      [(ngModel)]="code_text"
      rows="10"
      placeholder="Paste your code here"
      style="width: 100%;"
    ></textarea>

    <br /><br />

    <button (click)="explain()">Explain Code</button>

    <pre style="background:#f4f4f4; padding:10px;">{{ explanation }}</pre>
  `,
})
export class AppComponent {
  language = 'C++';
  code_text = '';
  explanation = '';

  constructor(private http: HttpClient) {}

  explain() {
    this.http
      .post<any>('http://localhost:3000/api/code/explain', {
        language: this.language,
        code_text: this.code_text,
      })
      .subscribe({
        next: (res) => (this.explanation = res.explanation),
        error: (err) => (this.explanation = 'Error: ' + err.message),
      });
  }
}
