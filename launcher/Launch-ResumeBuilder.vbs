Option Explicit

Dim fso, shell, scriptDir, projectDir

Set fso = CreateObject("Scripting.FileSystemObject")
Set shell = CreateObject("WScript.Shell")

scriptDir = fso.GetParentFolderName(WScript.ScriptFullName)
projectDir = fso.GetParentFolderName(scriptDir)

If IsServerUp("http://localhost:3001/api/versions") Then
    ' Already running from a previous launch - just open a tab.
    shell.Run "http://localhost:5173", 1, False
Else
    ' Cold start - launch both servers hidden; Vite opens the browser itself once ready.
    shell.CurrentDirectory = projectDir
    shell.Run "cmd /c npm run dev", 0, False
End If

Function IsServerUp(url)
    Dim http
    IsServerUp = False
    On Error Resume Next
    Set http = CreateObject("MSXML2.XMLHTTP")
    http.Open "GET", url, False
    http.Send
    If Err.Number = 0 Then
        If http.Status >= 200 And http.Status < 500 Then
            IsServerUp = True
        End If
    End If
    On Error Goto 0
End Function
